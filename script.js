function generateLetter(){
  const role=document.getElementById('role').value;
  const skills=document.getElementById('skills').value;
  const output=document.getElementById('output');

  let text=`Dear Hiring Manager,

I am excited to apply for the ${role} position. With skills in ${skills}, I am confident I can contribute effectively.

I am a passionate developer with a strong learning mindset.

Looking forward to contributing to your team.

Sincerely,
Your Name`;

  output.innerHTML='';
  typeEffect(text,output);
}

function typeEffect(text,el){
  let i=0;
  function typing(){
    if(i<text.length){
      el.innerHTML+=text.charAt(i);
      i++;
      setTimeout(typing,20);
    }
  }
  typing();
}

function downloadLetter(){
  const text=document.getElementById('output').innerText;

  const blob=new Blob([text],{type:'text/plain'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download='cover-letter.txt';
  a.click();
}