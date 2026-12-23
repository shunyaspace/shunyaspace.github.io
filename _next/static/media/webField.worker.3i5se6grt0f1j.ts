import { buildWebCloud } from "./webCloud";
import { buildWebField } from "./webField";

export interface WebOrder {
  file: ArrayBuffer;
  /** Cells a side of the movement field, of the cloud, and points a side that slide along. */
  field: number;
  cells: number;
  points: number;
  stage: number;
}

onmessage = ({ data }: MessageEvent<WebOrder>) => {
  const cloud = buildWebCloud(buildWebField(data.file, data.field), data.field, data.cells, data.points, data.stage);
  postMessage(cloud, { transfer: [cloud.buffer] });
};
