const titles=[
'Начальные сведения о теории управления','Математические модели','Модели линейных объектов','Типовые динамические звенья','Структурные схемы','Анализ систем управления','Синтез регуляторов','Случайные события','Случайные процессы','Оценка и моделирование случайных процессов','Морское волнение','Оптимизация систем при случайных возмущениях','Оптимальные следящие системы'];
const descriptions=['Системы управления, принципы и классификация','Связь входа и выхода, линейность, линеаризация','Передаточные функции, состояния и частотные характеристики','Апериодические, колебательные, интегрирующие звенья','Правила преобразования и одноконтурная система','Точность, устойчивость, переходные процессы, робастность','ПИД-регуляторы, размещение полюсов и коррекция','Случайные величины и распределения','Стационарность, корреляция и спектральная плотность','Оценка характеристик и моделирование сигналов','Спектры волнения и воздействие на судно','Оптимальная фильтрация и управление','Постановка и решение задач слежения'];
// Демонстрационные вопросы интерфейса. Полные банки вопросов добавляются после сверки формулировок и ключей с оригиналом.
const demo=[
{q:'Какие два основных объекта выделяются в задаче управления?',a:['Управляемый объект и управляющее устройство (регулятор)','Датчик и исполнительный механизм','Задающее воздействие и помеха','Вход и выход'],c:0,e:'В задаче управления выделяют управляемый объект и управляющий объект — регулятор.'},
{q:'Как обычно называют управляющий объект в системе управления?',a:['Исполнительным механизмом','Регулятором','Датчиком','Фильтром'],c:1,e:'Управляющий объект обычно называют регулятором.'},
{q:'Для чего в системе управления нужен датчик?',a:['Для усиления мощности','Для измерения величины и преобразования её в удобный сигнал','Для задания закона регулирования','Для создания возмущения'],c:1,e:'Датчик преобразует информацию об измеряемой физической величине в сигнал, удобный для обработки.'},
{q:'Как называется управление, при котором поддерживается заданное значение управляемой переменной?',a:['Слежение','Регулирование (стабилизация)','Моделирование','Идентификация'],c:1,e:'Регулирование направлено на поддержание требуемого значения управляемой переменной.'},
{q:'Какую роль выполняет исполнительный механизм?',a:['Измеряет выходную величину','Преобразует управляющий сигнал в физическое воздействие на объект','Оценивает устойчивость','Формирует случайное воздействие'],c:1,e:'Исполнительный механизм реализует управляющее воздействие на объект.'}
];
let current=0,index=0,score=0,chosen=null,answered=false;const completed=new Set();
const root=document.getElementById('chapters');titles.forEach((t,i)=>{const b=document.createElement('button');b.className='chapter';b.innerHTML=`<span class="num">${String(i+1).padStart(2,'0')}</span><span class="status">${i===0?'ДЕМО':'ГОТОВИТСЯ'}</span><h3>${t}</h3><p>${descriptions[i]}</p>`;b.onclick=()=>openQuiz(i);root.appendChild(b)});
function openQuiz(i){current=i;index=0;score=0;chosen=null;answered=false;document.getElementById('quiz').classList.remove('hidden');document.getElementById('qchapter').textContent=`Глава ${i+1} · ${titles[i]}`;render()}
function render(){const q=demo[index%demo.length];document.getElementById('counter').textContent=`Вопрос ${index+1} / 25`;document.getElementById('bar').style.width=`${(index+1)/25*100}%`;document.getElementById('question').textContent=q.q;document.getElementById('feedback').textContent='';document.getElementById('next').disabled=true;document.getElementById('next').textContent='Ответить';const a=document.getElementById('answers');a.innerHTML='';chosen=null;answered=false;q.a.forEach((v,n)=>{const x=document.createElement('button');x.className='answer';x.textContent=`${'АБВГ'[n]}. ${v}`;x.onclick=()=>{if(answered)return;chosen=n;document.querySelectorAll('.answer').forEach(z=>z.classList.remove('selected'));x.classList.add('selected');document.getElementById('next').disabled=false};a.appendChild(x)})}
document.getElementById('next').onclick=()=>{const q=demo[index%demo.length];if(!answered){answered=true;const ok=chosen===q.c;if(ok)score++;document.querySelectorAll('.answer').forEach((x,n)=>{if(n===q.c)x.classList.add('correct');else if(n===chosen)x.classList.add('wrong')});document.getElementById('feedback').textContent=(ok?'Верно. ':'Неверно. ')+q.e;document.getElementById('next').textContent=index===24?'Результат':'Далее';return}if(index===24){document.getElementById('question').textContent=`Результат: ${score} из 25`;document.getElementById('answers').innerHTML=`<p>Демонстрационный режим: пока доступны 5 проверочных вопросов, повторяемых для проверки интерфейса. Финальный банк из 25 уникальных вопросов на главу будет внесён после редакторской сверки с источником.</p>`;document.getElementById('feedback').textContent='';document.getElementById('next').textContent='Закрыть';document.getElementById('next').onclick=()=>document.getElementById('quiz').classList.add('hidden');completed.add(current);document.getElementById('progress').textContent=`${completed.size} из 13 пройдено`;return}index++;render()};document.getElementById('close').onclick=()=>document.getElementById('quiz').classList.add('hidden');
// Автоматическое открытие главы по параметру в URL (например, ?chapter=01)
window.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const chapter = params.get('chapter');
  
  if (chapter) {
    // Находим карточку главы на странице по её номеру (например, "01") и кликаем по ней
    const cards = document.querySelectorAll('[data-chapter], .card, .chapter-card, button, a');
    for (const el of cards) {
      if (el.textContent.trim().startsWith(chapter.padStart(2, '0'))) {
        el.click();
        break;
      }
    }
  }
});
