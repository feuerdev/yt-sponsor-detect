// SPDX-License-Identifier: GPL-3.0-only
import {giveConsent} from './viewer/consent.js';
const agree=document.getElementById('agree');
agree.addEventListener('click',async()=>{
    agree.disabled=true;
    try{await giveConsent(chrome.storage.local);document.getElementById('done').hidden=false;agree.hidden=true;}
    catch{agree.disabled=false;document.getElementById('error').textContent='Could not save your answer. Try again.';}
});
