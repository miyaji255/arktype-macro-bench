# arktype benchmark with macro

This is a benchmark project to compare the performance of arktype with and without macros.

**Node.js**
| (index) | Task name                    | Latency avg (ns)  | Latency med (ns)  | Throughput avg (ops/s) | Throughput med (ops/s) | Samples |
|---------|------------------------------|-------------------|-------------------|------------------------|------------------------|---------|
| 0       | 'type - simple object'       | '90609 ± 5.96%'   | '74494 ± 2859.0'  | '12728 ± 0.30%'        | '13424 ± 524'          | 11037   |
| 1       | 'typeMacro - simple object'  | '7475.1 ± 1.32%'  | '6759.0 ± 68.00'  | '142769 ± 0.06%'       | '147951 ± 1495'        | 133777  |
| 2       | 'type - simple object2'      | '174605 ± 1.28%'  | '154127 ± 8143.0' | '6145 ± 0.44%'         | '6488 ± 352'           | 5728    |
| 3       | 'typeMacro - simple object2' | '2949.9 ± 1.36%'  | '2415.0 ± 214.00' | '408484 ± 0.05%'       | '414079 ± 37005'       | 339028  |
| 4       | 'type - complex nested'      | '166255 ± 11.01%' | '134425 ± 6253.0' | '7036 ± 0.41%'         | '7439 ± 353'           | 6015    |
| 5       | 'typeMacro - complex nested' | '3389.1 ± 1.18%'  | '2654.0 ± 247.00' | '371600 ± 0.06%'       | '376790 ± 35411'       | 295062  |

**Bun**
| (index) | Task name                    | Latency avg (ns)  | Latency med (ns)  | Throughput avg (ops/s) | Throughput med (ops/s) | Samples |
|---------|------------------------------|-------------------|-------------------|------------------------|------------------------|---------|
| 0       | 'type - simple object'       | '90609 ± 5.96%'   | '74494 ± 2859.0'  | '12728 ± 0.30%'        | '13424 ± 524'          | 11037   |
| 1       | 'typeMacro - simple object'  | '7475.1 ± 1.32%'  | '6759.0 ± 68.00'  | '142769 ± 0.06%'       | '147951 ± 1495'        | 133777  |
| 2       | 'type - simple object2'      | '174605 ± 1.28%'  | '154127 ± 8143.0' | '6145 ± 0.44%'         | '6488 ± 352'           | 5728    |
| 3       | 'typeMacro - simple object2' | '2949.9 ± 1.36%'  | '2415.0 ± 214.00' | '408484 ± 0.05%'       | '414079 ± 37005'       | 339028  |
| 4       | 'type - complex nested'      | '166255 ± 11.01%' | '134425 ± 6253.0' | '7036 ± 0.41%'         | '7439 ± 353'           | 6015    |
| 5       | 'typeMacro - complex nested' | '3389.1 ± 1.18%'  | '2654.0 ± 247.00' | '371600 ± 0.06%'       | '376790 ± 35411'       | 295062  |

## Usage

```bash
bun build src/bench.ts --outfile=src/bench.js
node src/bench.js
bun src/bench.js
```