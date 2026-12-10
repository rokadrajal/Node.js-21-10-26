import Cardlayout from "./Cardlayout";

export default function Catalog({ data }) {
  return <Cardlayout data={data} basePath="/catalog" rootTitle="CATALOG" />;
}