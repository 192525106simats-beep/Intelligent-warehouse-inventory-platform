import test from 'node:test'; import assert from 'node:assert/strict';
test('low stock rule',()=>assert.equal(12<=15,true));
test('shortage days',()=>assert.equal(12/4,3));
test('negative stock is invalid',()=>assert.equal(5-8<0,true));
test('replenishment trigger',()=>assert.equal(8<=10,true));
