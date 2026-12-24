import arrow from "assets/ui/arrow.png";
import { PixelButton } from "shared/ui";

type Props = {
  formId: string;
  isSummary: boolean;
  canContinue: boolean;
  onBack?: () => void;
};

export const GuestActions = ({ formId, isSummary, canContinue, onBack }: Props) => {
  if (isSummary) {
    return (
      <PixelButton tone="green" type="submit" form={formId}>
        Скопировать ответ
      </PixelButton>
    );
  }

  return (
    <>
      {onBack && (
        <PixelButton tone="purple" onClick={onBack}>
          <img src={arrow} alt="" />
          Назад
        </PixelButton>
      )}

      <PixelButton tone="green" type="submit" form={formId} disabled={!canContinue}>
        Далее
        <img src={arrow} alt="" />
      </PixelButton>
    </>
  );
};
