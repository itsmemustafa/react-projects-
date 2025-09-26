export default function reducer(state, action) {
    switch (action.type) {
      case "sum":
        return action.firstNum + action.secondNum;
      case "sub":
        return action.firstNum - action.secondNum;
      case "Multiply":
        return action.firstNum * action.secondNum;
      case "Divide":
        if (action.secondNum === 0) {
          return "Cannot divide by zero";
        }
        return action.firstNum / action.secondNum;
      default:
        return state;
    }
  }