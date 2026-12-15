'use strict';

// Browser adaptation of exam_average_calculator.py in Hui Wen’s project.
const examSubjects=['Malay Language','Chinese Language','English Language','Mathematics','Science','History','Geography','Moral Education','Computer Science/RBT','Art'];
const examSample=[88,76,92,85,79,67,73,90,95,80];
const examScale=[[85,'A'],[70,'B'],[60,'C'],[50,'D'],[41,'E'],[0,'F']];

function examGrade(value){
  return examScale.find(([min])=>value>=min)[1];
}
function examResult(marks){
  if(marks.length!==examSubjects.length)return null;
  const scores=marks.map(mark=>String(mark).trim()===''?NaN:Number(mark));
  const invalid=scores.findIndex(n=>!Number.isFinite(n)||n<0||n>100);
  if(invalid!==-1)return {invalid};
  const mean=scores.reduce((sum,score)=>sum+score,0)/scores.length;
  return {mean,overall:examGrade(mean),grades:scores.map(examGrade)};
}
function initGrades(form){
  const fields=form.querySelector('.subject-fields');
  fields.innerHTML=examSubjects.map((label,i)=>`<div class="subject-entry">
    <label for="mark-${i}">${label}</label>
    <input id="mark-${i}" type="text" inputmode="decimal" aria-label="${label} mark" required value="${examSample[i]}" autocomplete="off" spellcheck="false">
    <span class="letter" aria-label="${label} grade">–</span>
  </div>`).join('');
  const inputs=Array.from(fields.querySelectorAll('input'));
  const letters=fields.querySelectorAll('.letter');
  const name=form.querySelector('#exam-name');
  const message=form.querySelector('.exam-feedback');
  const report=form.querySelector('.grade-report');
  const bands=form.parentElement.querySelector('.grade-bands');
  bands.innerHTML=examScale.map(([n,grade])=>`<span><b>${grade}</b>${n}+</span>`).join('');
  function clearReport(){
    report.hidden=true;
    message.textContent='';
    fields.classList.remove('graded');
    inputs.forEach((input,i)=>{
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
      letters[i].textContent='–';
    });
  }
  function loadValues(sample){
    clearReport();
    name.value=sample?'Mei Tan':'';
    inputs.forEach((input,i)=>input.value=sample?examSample[i]:'');
    inputs[0].focus();
    inputs[0].select();
  }
  form.querySelector('[data-sample]').onclick=()=>loadValues(true);
  form.querySelector('[data-clear]').onclick=()=>loadValues(false);
  form.oninput=clearReport;
  form.onsubmit=event=>{
    event.preventDefault();
    clearReport();
    const marks=inputs.map(input=>input.value.trim());
    const result=examResult(marks.map(value=>/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(value)?value:''));
    if(result.invalid!==undefined){
      const i=result.invalid;
      message.textContent=`${examSubjects[i]} needs a mark between 0 and 100.`;
      const field=inputs[i];
      field.setAttribute('aria-invalid','true');
      field.setAttribute('aria-describedby','grade-error');
      field.focus({preventScroll:true});
      field.select();
      field.scrollIntoView({block:'center'});
      return;
    }
    letters.forEach((el,i)=>el.textContent=result.grades[i]);
    fields.classList.add('graded');
    report.querySelector('.exam-student').textContent=name.value.trim()||'10 subjects';
    report.querySelector('.exam-mean').textContent=result.mean.toFixed(2);
    report.querySelector('.exam-overall').textContent=result.overall;
    report.hidden=false;
    report.focus({preventScroll:true});
    report.scrollIntoView({block:'nearest'});
  };
}
