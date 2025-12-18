import ts from 'typescript';
import * as fs from 'fs';
import * as path from 'path';

const SCHEMA_PATH = path.join(__dirname, '../src/app/core/models/schema.d.ts');
const OUTPUT_PATH = path.join(__dirname, '../src/app/core/models/models.ts');

function generate() {
  const program = ts.createProgram([SCHEMA_PATH], {});
  const sourceFile = program.getSourceFile(SCHEMA_PATH);

  if (!sourceFile) {
    console.error('Could not find schema file.');
    return;
  }

  const schemaNames: string[] = [];

  // Recursive function to find the 'schemas' interface/type
  function visit(node: ts.Node) {
    // Look for the 'components' interface
    if (ts.isInterfaceDeclaration(node) && node.name.text === 'components') {
      node.members.forEach((member) => {
        // Look for the 'schemas' property inside components
        if (
          ts.isPropertySignature(member) &&
          ts.isIdentifier(member.name) &&
          member.name.text === 'schemas'
        ) {
          // Inside 'schemas', we find the type literal { Product: {...}, User: {...} }
          if (member.type && ts.isTypeLiteralNode(member.type)) {
            member.type.members.forEach((schema) => {
              if (
                ts.isPropertySignature(schema) &&
                ts.isIdentifier(schema.name)
              ) {
                schemaNames.push(schema.name.text);
              }
            });
          }
        }
      });
    }
    ts.forEachChild(node, visit);
  }

  visit(sourceFile);

  // Generate the clean export file
  const exports = schemaNames
    .map((name) => `export type ${name} = components['schemas']['${name}'];`)
    .join('\n');

  const finalContent = `import { components } from './schema';\n\n${exports}\n`;
  fs.writeFileSync(OUTPUT_PATH, finalContent);
  console.log(
    `✅ Perfectly extracted ${schemaNames.length} models using TS Compiler API.`
  );
}

generate();
