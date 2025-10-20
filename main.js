/**
 * JavaScript 6일차 과제
 * 계산기 만들기
 *
 * 출력 확인법
 * Terminal 창에 다음 코드를 작성해주세요.
 * node main
 *
 * 요구사항
 * - 사칙연산이 가능한 계산기 함수를 만들어주세요.
 *  - num1, num2, operator 매개변수를 받아 다음과 같이 계산해주세요.
 *    - operator: `+`
 *      - calculateData.history: calculateData.view
 *      - calculateData.view: `num1 + num2`
 *    - operator: `-`
 *      - calculateData.history: calculateData.view
 *      - calculateData.view: `num1 - num2`
 *    - operator: `*`
 *      - calculateData.history: calculateData.view
 *      - calculateData.view: `num1 * num2`
 *    - operator: `/`
 *      - calculateData.history: calculateData.view
 *      - calculateData.view: `num1 / num2`
 *      - 0으로 나눌 경우는 0이 저장되게 해주세요.
 */

const calculateData = {
  view: 0,
  history: 0,
};

function calculator(num1, num2, operator) {
  // 연산자에 맞는 연산 결과를 반환하는 함수를 만들어주세요.
  //1. 이전 값 history에 저장
  calculateData.history = calculateData.view;

  //2. 숫자형으로 변환 (문자열로 들어올 경우 대비)
  const a = Number(num1);
  const b = Number(num2);

  //3. 연산 결과를 담을 변수
  let result = 0;

  //4. 연산자에 따라 계산
  if (operator === '+') {
    result = a + b;
  } else if (operator === '-') {
    result = a - b;
  } else if (operator === '*') {
    result = a * b;
  } else if (operator === '/') {
    if (b === 0) {
      result = 0;
    } else {
      result = a / b;
    }
  } else {
    console.log('지원하지 않는 연산자입니다', operator);
    return;
  }

  //5. 새 결과를 view에 저장
  calculateData.view = result;
}

// 계산기 테스트용 출력 코드
console.log(
  `view is ${calculateData.view}, history is ${calculateData.history}`
);
calculator(1, 2, '+');
console.log(
  `view is ${calculateData.view}, history is ${calculateData.history}`
);
calculator(2, 1, '-');
console.log(
  `view is ${calculateData.view}, history is ${calculateData.history}`
);
calculator(2, 2, '*');
console.log(
  `view is ${calculateData.view}, history is ${calculateData.history}`
);
calculator(2, 2, '/');
console.log(
  `view is ${calculateData.view}, history is ${calculateData.history}`
);
