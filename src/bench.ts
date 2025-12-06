import { typeMacro } from "./macro.js" with { type: "macro" };
import { type } from "arktype";
import { Bench} from "tinybench";
import { typeRuntime } from "./type.js";

const benches = new Bench();

benches.add("type - simple object", () => {
	type({
		_: "symbol[]",
		__: { ___: "symbol[]" }
	})

	type(["symbol[]", "symbol[]", ["symbol[]"]])
});

benches.add("typeMacro - simple object", () => {
  typeRuntime(
    typeMacro({
      _: "symbol[]",
      __: { ___: "symbol[]" }
    })
  )
});

benches.add("type - simple object2", () => {
  type({
    a: "string",
    b: "number",
    c: {
      d: "boolean",
      e: ["string", "number", { f: "symbol[]" }]
    },
    g: {
      h: {
        i: {
          j: "string[]"
        }
      }
    }
  });
});

benches.add("typeMacro - simple object2", () => {
  typeRuntime(
    typeMacro({
      a: "string",
      b: "number",
      c: {
        d: "boolean",
        e: ["string", "number", { f: "symbol[]" }]
      },
      g: {
        h: {
          i: {
            j: "string[]"
          }
        }
      }
    })
  )
});

benches.add("type - complex nested", () => {
  type({
    articleId: "string.uuid",
    title: "string",
    content: "string",
    createdAt: "Date",
    updatedAt: "Date",
    author: {
      userId: "string.uuid",
      username: "string",
      bio: "string",
      email: "string.email", 
      sex: "'male' | 'female' | 'other'",
      birthDate: "Date",
      isActive: "boolean",
    },
  });
});

benches.add("typeMacro - complex nested", () => {
  typeRuntime(
    typeMacro({
      articleId: "string.uuid",
      title: "string",
      content: "string",
      createdAt: "Date",
      updatedAt: "Date",
      author: {
        userId: "string.uuid",
        username: "string",
        bio: "string",
        email: "string.email",
        sex: "'male' | 'female' | 'other'",
        birthDate: "Date",
        isActive: "boolean",
      },
    })
  )
});


await benches.run();
console.table(benches.table());

