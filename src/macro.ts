import { type } from "arktype";

export const typeMacro = <def>(def: def) => {
  const schema = type(def as any);
  if (!schema.precompilation) throw new Error("Type macro failed to precompile schema");
  return {
    precompilation: schema.precompilation,
    id: schema.internal.id,
  };
};
