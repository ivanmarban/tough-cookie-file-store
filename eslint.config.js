import neostandard from 'neostandard'
import jsdoc from 'eslint-plugin-jsdoc'

const tseslint = neostandard.plugins['typescript-eslint']

export default [
  ...neostandard({ ts: true, env: ['jest'], ignores: ['dist/**', 'coverage/**'] }),
  ...tseslint.configs.recommended,
  {
    plugins: { jsdoc },
    rules: {
      'jsdoc/check-alignment': 'warn',
      'jsdoc/check-indentation': 'warn',
      'jsdoc/check-param-names': 'warn',
      'jsdoc/check-tag-names': 'warn',
      'jsdoc/check-types': 'warn',
      'jsdoc/require-jsdoc': [
        'warn',
        {
          require: {
            FunctionDeclaration: true,
            MethodDefinition: true,
            ClassDeclaration: true
          }
        }
      ],
      'jsdoc/require-param': 'warn',
      'jsdoc/require-param-type': 'warn',
      'jsdoc/require-returns': 'warn',
      'jsdoc/require-returns-type': 'warn',
      '@typescript-eslint/no-explicit-any': 'off'
    }
  }
]
