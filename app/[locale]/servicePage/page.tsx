import { useTranslations } from "next-intl";

const ServicePage = () => {
    const t = useTranslations("ServicePage"); 
  return (
    <div>
        <h1>{t("title")}</h1>
    </div>
  )
}

export default ServicePage