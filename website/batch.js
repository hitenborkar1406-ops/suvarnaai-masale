(() => {
  const form=document.querySelector('#batchForm'),input=form.elements.code;
  const show=()=>{
    const id=input.value.trim().toUpperCase(),records=Store.config.batches;
    const i=['en','hi','mr'].indexOf(document.documentElement.lang);
    const row=Object.hasOwn(records,id)?records[id]:null;
    document.querySelector('#record').textContent=!id?'':!row?
      ['No verified match. Check the label or contact us.','रिकॉर्ड नहीं मिला। लेबल जाँचें या संपर्क करें।','नोंद सापडली नाही. लेबल तपासा किंवा संपर्क करा.'][i]:
      [id,['Packed','पैकिंग','पॅक केले'][i]+' · '+row.packed,['Best before','इससे पहले उपयोग करें','याआधी वापरा'][i]+' · '+row.bestBefore,row.storage[i]].join('\n');
  };
  input.value=(new URLSearchParams(location.search).get('code')||'').slice(0,40);
  form.addEventListener('submit',e=>{e.preventDefault();show()});
  input.addEventListener('input',()=>document.querySelector('#record').textContent='');
  window.addEventListener('translated',show);
  if(input.value)show();
})();
