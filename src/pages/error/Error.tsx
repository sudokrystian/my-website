import { useTranslation } from "react-i18next";

const Error = () => {
  const { t } = useTranslation("common");
  return <h1>{t("notFound")}</h1>;
};

export default Error;
