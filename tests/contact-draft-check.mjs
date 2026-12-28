import test from 'node:test';
import assert from 'node:assert/strict';
import { contactDraft } from '../src/lib/contact-draft.ts';
const valid={name:'Example Name',email:'person@example.invalid',subject:'A project & question?',message:'First line\nSecond line — hello'};
test('mail draft uses fixed recipient and encoded fields',()=>{
 const url=new URL(contactDraft(valid));assert.equal(url.pathname,'cyberneticstech001@gmail.com');assert.equal(url.searchParams.get('subject'),valid.subject);assert.ok(url.searchParams.get('body').includes(valid.message));assert.equal(url.searchParams.has('bcc'),false);
});
test('invalid email, header injection and oversized input are refused',()=>{
 for(const change of [{name:''},{email:'bad'},{subject:'Title\r\nBcc: other@example.invalid'},{message:'x'.repeat(2001)},{message:'😀'.repeat(1000)}]) assert.throws(()=>contactDraft({...valid,...change}));
});
