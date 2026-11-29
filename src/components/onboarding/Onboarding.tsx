import React, { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { ChevronDown } from "lucide-react";
import type { ModelInfo } from "@/bindings";
import type { ModelCardStatus } from "./ModelCard";
import ModelCard, { isLegacySource } from "./ModelCard";
import HandyTextLogo from "../icons/HandyTextLogo";
import { Button } from "../ui/Button";
import { useModelStore } from "../../stores/modelStore";
import { vietnameseResult } from "@/lib/utils/vietnameseModels";
import { pickModels, type PickKind } from "@/lib/utils/modelPicks";

/** The suggestions labelled on the first-launch model step, in order. */
const ONBOARDING_PICKS: PickKind[] = ["best", "balanced", "light"];

interface OnboardingProps {
  onModelSelected: () => void;
  preview?: boolean;
}

const Onboarding: React.FC<OnboardingProps> = ({
  onModelSelected,
  preview = false,
}) => {
  const { t } = useTranslation();
  const {
    models,
    downloadModel,
    selectModel,
    downloadingModels,
    verifyingModels,
    extractingModels,
    downloadProgress,
    downloadStats,
    cancelDownload,
  } = useModelStore();
  const [selectedModelId, setSelectedModelId] = useState<string | null>(null);
  const [pickedModelId, setPickedModelId] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);
  const hasPreselected = useRef(false);
  const hasStartedSelection = useRef(false);

  const isBusy = selectedModelId !== null;

  // Curate the download list: legacy (.bin/ONNX) downloads are deprecated and
  // never shown here (they still appear in the compatible section if already on
  // disk). The catalog arrives rank-sorted, so the first two recommended models
  // are the featured picks; in SpeakEase those are the two best measured on
  // Vietnamese (see vietnameseModels.ts). Everything else hides behind "Show all".
  const { downloadable, topPicks, pickKinds, otherRecommended, rest } =
    useMemo(() => {
      const downloadable = models.filter(
        (m: ModelInfo) => !m.is_downloaded && !isLegacySource(m),
      );
      // SpeakEase: the models measured on Vietnamese lead, best first, and
      // count as recommended whatever the catalog says.
      const vietnamese = downloadable
        .filter((m: ModelInfo) => vietnameseResult(m) !== null)
        .sort(
          (a: ModelInfo, b: ModelInfo) =>
            (vietnameseResult(a)?.wer ?? 0) - (vietnameseResult(b)?.wer ?? 0),
        );
      const recommended = [
        ...vietnamese,
        ...downloadable.filter(
          (m: ModelInfo) => m.is_recommended && !vietnamese.includes(m),
        ),
      ];
      // `models` arrives in editorial rank order (the backend sorts by rank_of,
      // then accuracy), so keep that order here: ranked-but-not-recommended models
      // surface first, then the unranked tail by accuracy.
      const rest = downloadable.filter(
        (m: ModelInfo) => !recommended.includes(m),
      );
      // The suggested trio leads: most accurate, balanced, lightest
      // (measured on Vietnamese, modelPicks.ts). Without picks, the two best.
      const picked = pickModels(downloadable, "vi").filter((pick) =>
        ONBOARDING_PICKS.includes(pick.kind),
      );
      const topPicks = picked.length
        ? picked.map((pick) => pick.model)
        : recommended.slice(0, 2);
      return {
        downloadable,
        topPicks,
        pickKinds: new Map(picked.map((pick) => [pick.model.id, pick.kind])),
        otherRecommended: recommended.filter((m) => !topPicks.includes(m)),
        rest,
      };
    }, [models]);

  const hasRecommended = topPicks.length > 0 || otherRecommended.length > 0;
  // When nothing recommended remains to download (e.g. all already on disk),
  // there is no curated subset to collapse, so just show the full list.
  const showRest = showAll || !hasRecommended;

  // The first top pick is ready to download on arrival.
  useEffect(() => {
    if (hasPreselected.current || topPicks.length === 0) return;
    hasPreselected.current = true;
    setPickedModelId(topPicks[0].id);
  }, [topPicks]);

  // Watch for the selected model to finish downloading + verifying + extracting
  useEffect(() => {
    // Debug previews are inert: never switch the user's active model. Guarded
    // here as well as in the handlers because this is where the backend call
    // actually happens.
    if (preview) return;

    if (!selectedModelId) {
      hasStartedSelection.current = false;
      return;
    }

    const model = models.find((m) => m.id === selectedModelId);
    const stillDownloading = selectedModelId in downloadingModels;
    const stillVerifying = selectedModelId in verifyingModels;
    const stillExtracting = selectedModelId in extractingModels;

    if (
      model?.is_downloaded &&
      !stillDownloading &&
      !stillVerifying &&
      !stillExtracting &&
      !hasStartedSelection.current
    ) {
      hasStartedSelection.current = true;

      // Model is ready — select it and transition
      selectModel(selectedModelId).then((success) => {
        if (success) {
          onModelSelected();
        } else {
          toast.error(t("onboarding.errors.selectModel"));
          hasStartedSelection.current = false;
          setSelectedModelId(null);
        }
      });
    }
  }, [
    selectedModelId,
    models,
    downloadingModels,
    verifyingModels,
    extractingModels,
    selectModel,
    onModelSelected,
    preview,
    t,
  ]);

  const handleDownloadModel = async (modelId: string) => {
    if (preview) return;

    setSelectedModelId(modelId);

    // Error toast is handled centrally by the model-download-failed event listener
    // in modelStore — no toast here to avoid duplicates.
    const success = await downloadModel(modelId);
    if (!success) {
      setSelectedModelId(null);
    }
  };

  const handleCancelDownload = async (modelId: string) => {
    if (preview) return;

    const success = await cancelDownload(modelId);
    if (success) {
      setSelectedModelId(null);
    }
  };

  const handleSelectExistingModel = (modelId: string) => {
    if (preview) return;

    setSelectedModelId(modelId);
  };

  const pickedModel = models.find((m: ModelInfo) => m.id === pickedModelId);

  const handleConfirm = () => {
    if (!pickedModel) return;
    if (pickedModel.is_downloaded) {
      handleSelectExistingModel(pickedModel.id);
    } else {
      handleDownloadModel(pickedModel.id);
    }
  };

  const getModelStatus = (modelId: string): ModelCardStatus => {
    if (modelId in extractingModels) return "extracting";
    if (modelId in verifyingModels) return "verifying";
    if (modelId in downloadingModels) return "downloading";
    return "downloadable";
  };

  const getExistingModelStatus = (modelId: string): ModelCardStatus => {
    if (selectedModelId === modelId) return "switching";
    return "available";
  };

  const getModelDownloadProgress = (modelId: string): number | undefined => {
    return downloadProgress[modelId]?.percentage;
  };

  const getModelDownloadSpeed = (modelId: string): number | undefined => {
    return downloadStats[modelId]?.speed;
  };

  return (
    <div className="h-screen w-full flex flex-col p-6 gap-4">
      <div className="flex flex-col items-center gap-2 shrink-0">
        <HandyTextLogo width={200} />
        <p className="text-sm text-text/50">
          {t("onboarding.stepMarker", { current: 2, total: 2 })}
        </p>
        <p className="text-text/70 max-w-md font-medium mx-auto">
          {t("onboarding.subtitle")}
        </p>
      </div>

      <div className="max-w-[600px] w-full mx-auto text-center flex-1 flex flex-col min-h-0">
        <div className="space-y-6 pb-6 flex-1 overflow-y-auto min-h-0">
          {models.some((m: ModelInfo) => m.is_downloaded) && (
            <div className="space-y-3">
              <div className="text-left">
                <h2 className="text-sm font-medium text-text/60">
                  {t("onboarding.existingModelsTitle")}
                </h2>
              </div>
              {models
                .filter((m: ModelInfo) => m.is_downloaded)
                .map((model: ModelInfo) => (
                  <ModelCard
                    key={model.id}
                    model={model}
                    status={getExistingModelStatus(model.id)}
                    disabled={isBusy}
                    onSelect={setPickedModelId}
                    selected={pickedModelId === model.id}
                    showRecommended={false}
                  />
                ))}
            </div>
          )}

          {downloadable.length > 0 && (
            <div className="space-y-3">
              <div className="text-left">
                <h2 className="text-sm font-medium text-text/60">
                  {t("onboarding.downloadModelsTitle")}
                </h2>
              </div>

              {topPicks.map((model: ModelInfo) => (
                <ModelCard
                  key={model.id}
                  model={model}
                  variant="featured"
                  pick={(() => {
                    const kind = pickKinds.get(model.id);
                    return kind
                      ? {
                          label: t(`settings.models.picks.${kind}.label`),
                          primary: kind === "best",
                        }
                      : undefined;
                  })()}
                  status={getModelStatus(model.id)}
                  disabled={isBusy}
                  onSelect={setPickedModelId}
                  selected={pickedModelId === model.id}
                  onCancel={handleCancelDownload}
                  downloadProgress={getModelDownloadProgress(model.id)}
                  downloadSpeed={getModelDownloadSpeed(model.id)}
                  showRecommended={false}
                />
              ))}

              {otherRecommended.map((model: ModelInfo) => (
                <ModelCard
                  key={model.id}
                  model={model}
                  status={getModelStatus(model.id)}
                  disabled={isBusy}
                  onSelect={setPickedModelId}
                  selected={pickedModelId === model.id}
                  onCancel={handleCancelDownload}
                  downloadProgress={getModelDownloadProgress(model.id)}
                  downloadSpeed={getModelDownloadSpeed(model.id)}
                  showRecommended={false}
                />
              ))}

              {hasRecommended && rest.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowAll((v) => !v)}
                  className="flex items-center justify-center gap-1.5 mx-auto py-1 text-sm font-medium text-text/60 hover:text-text transition-colors duration-200 motion-reduce:transition-none"
                >
                  {showAll
                    ? t("onboarding.showFewerModels")
                    : t("onboarding.showAllModels", {
                        total: downloadable.length,
                      })}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 motion-reduce:transition-none ${
                      showAll ? "rotate-180" : ""
                    }`}
                  />
                </button>
              )}

              <div
                aria-hidden={!showRest}
                className={`grid transition-[grid-template-rows,visibility] duration-200 motion-reduce:transition-none ${
                  showRest
                    ? "grid-rows-[1fr] visible"
                    : "grid-rows-[0fr] invisible"
                }`}
              >
                <div className="overflow-hidden space-y-3">
                  {rest.map((model: ModelInfo) => (
                    <ModelCard
                      key={model.id}
                      model={model}
                      status={getModelStatus(model.id)}
                      disabled={isBusy}
                      onSelect={setPickedModelId}
                      selected={pickedModelId === model.id}
                      onCancel={handleCancelDownload}
                      downloadProgress={getModelDownloadProgress(model.id)}
                      downloadSpeed={getModelDownloadSpeed(model.id)}
                      showRecommended={false}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="shrink-0 pt-3">
          <Button
            variant="primary"
            size="lg"
            className="w-full transition-colors duration-200 motion-reduce:transition-none"
            disabled={isBusy || !pickedModel}
            onClick={handleConfirm}
          >
            {pickedModel?.is_downloaded
              ? t("onboarding.useAction")
              : t("onboarding.downloadAction")}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
