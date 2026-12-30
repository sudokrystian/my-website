import { useLanguage } from "../../shared/language/language";

const Error = () => {
  const { pl } = useLanguage();
  return (
    <h1>{pl ? "Nie znaleziono strony." : "Error, website doesn't exist"}</h1>
  );
};

export default Error;
