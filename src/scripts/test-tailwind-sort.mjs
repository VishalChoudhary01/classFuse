import { compile } from "tailwindcss";

const compiler = await compile(`
    @tailwind utilities;
`);

console.log(
    "Compiler keys:",
    Object.keys(compiler)
);

console.log(
    "Has getClassOrder:",
    typeof compiler.getClassOrder
);