import test from 'node:test';
import assert from 'node:assert/strict';
import { rotate } from '../demo/cipher.mjs';
test('decodes the standalone exercise',()=>assert.equal(rotate('REVHUYH',-3),'OBSERVE'));
test('wraps uppercase and lowercase boundaries',()=>assert.equal(rotate('XYZ xyz',3),'ABC abc'));
test('preserves spacing, punctuation, digits and non-Latin characters',()=>assert.equal(rotate('Az 0317! 🌒 é',1),'Ba 0317! 🌒 é'));
test('normalizes large positive and negative shifts',()=>{assert.equal(rotate('ALPHABET',55),rotate('ALPHABET',3));assert.equal(rotate('ALPHABET',-55),rotate('ALPHABET',-3));});
test('reverses every shift for every ASCII letter',()=>{const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';for(let n=-52;n<=52;n++)assert.equal(rotate(rotate(alphabet,n),-n),alphabet);});
test('rejects noninteger shifts instead of silently corrupting text',()=>{for(const n of [1.2,NaN,Infinity,'3',undefined])assert.throws(()=>rotate('ABC',n),TypeError);});
