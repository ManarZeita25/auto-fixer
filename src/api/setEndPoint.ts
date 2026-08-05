import { FormatString } from "./FormatString";
export const setEndPoint = (
  endPoint: string,
  ...extraParamters: (string | number)[]
): string => {
  if (extraParamters.length > 0) {
    return FormatString(endPoint, ...extraParamters);
  } else {
    return endPoint;
  }
};
