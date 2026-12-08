/** 大阪LP「出張対応エリア一覧」— WordPress osak 相当 */
export const osakaServiceAreas = [
  {
    label: '大阪市内',
    text: '北区、都島区、福島区、此花区、中央区、西区、港区、大正区、天王寺区、浪速区、西淀川区、淀川区、東淀川区、東成区、生野区、旭区、城東区、鶴見区、阿倍野区、住之江区、住吉区、東住吉区、平野区、西成区'
  },
  {
    label: '北摂エリア',
    text: '豊中市、池田市、吹田市、高槻市、茨木市、箕面市、摂津市、島本町、豊能町、能勢町'
  },
  {
    label: '北河内・中河内エリア',
    text: '守口市、枚方市、八尾市、寝屋川市、大東市、柏原市、門真市、東大阪市、四條畷市、交野市'
  },
  {
    label: '南河内エリア',
    text: '富田林市、河内長野市、松原市、羽曳野市、藤井寺市、大阪狭山市、太子町、河南町、千早赤阪村'
  },
  {
    label: '泉州エリア',
    text: '堺市、岸和田市、泉大津市、貝塚市、泉佐野市、和泉市、高石市、泉南市、阪南市、忠岡町、熊取町、田尻町、岬町'
  }
] as const;

/** Place names in `osakaServiceAreas`, in list order. Group labels are not places. */
export function osakaMunicipalityNames(): string[] {
  return osakaServiceAreas.flatMap((area) =>
    area.text
      .split('、')
      .map((part) => part.trim())
      .filter((part) => part.length > 0)
  );
}
