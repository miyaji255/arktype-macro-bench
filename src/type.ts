import { $ark, type NodeId } from "@ark/schema";
import { Traversal, type } from "arktype";

export const typeRuntime = (func: {
    precompilation: string;
    id: NodeId; 
}) => {
  const functions = new Function(`return ${func.precompilation}`)() as Record<string, (data: unknown, ctx: Traversal) => void | boolean>;
  return (data: unknown) => {
    const ctx = new Traversal(data,$ark.config);
    const result = functions[`${func.id}Allows`](data, ctx);
    return result;
  }
}