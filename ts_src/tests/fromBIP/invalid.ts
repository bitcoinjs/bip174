import tape from 'tape';
import { Psbt } from '../../lib/psbt.js';
import { fixtures } from '../fixtures/invalid.js';
import { fixtures as validFixtures } from '../fixtures/valid.js';
import * as tools from 'uint8array-tools';
import { transactionFromBuffer } from '../utils/txTools.js';

// const res: any[] = [];

for (const f of fixtures) {
  tape(`Test: Should throw "${f.exception}"`, t => {
    t.throws(() => {
      Psbt.fromBase64(f.b64, transactionFromBuffer);
    }, new RegExp(f.exception));
    t.end();
  });
}
// setTimeout(() => {
//   let jsonStr = JSON.stringify(res, null, 2).replace(/("b64": ")/g, 'X$1');
//   jsonStr = jsonStr.replace(/X("b64": "[^"]{90})/g, '$1" +\nY"b64": "');
//   while (!!jsonStr.match(/"b64": "[^"]{91}/)) {
//     jsonStr = jsonStr.replace(/Y"b64": ("[^"]{90})/g, '$1" +\nY"b64": "');
//   }
//   jsonStr = jsonStr.replace(/^Y"b64": /gm, '');
//   jsonStr = jsonStr.replace(/ \+\n""\n/g, '');
//   console.log(jsonStr);
// }, 3000);

for (const tail of [
  Uint8Array.from([0x00]),
  Uint8Array.from([0x01, 0x02, 0x03, 0x04]),
]) {
  tape('Test: Should throw "Format Error: Extra data after PSBT"', t => {
    const raw = tools.concat([tools.fromBase64(validFixtures[0]), tail]);
    t.throws(() => {
      Psbt.fromBuffer(raw, transactionFromBuffer);
    }, new RegExp('Format Error: Extra data after PSBT'));
    t.end();
  });
}
