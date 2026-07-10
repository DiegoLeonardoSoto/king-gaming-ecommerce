export function useCounter( {value, onChange, max, min=1, disabled =false}) {

  const atMin = value <= min;
  const atMax = max !== null && value >= max;

  const decrement = () => {
    if(!disabled && !atMin) onChange( value - 1 )
  }


  const increment = () => {
    if(!disabled && !atMax) onChange( value + 1 )
  }


  return ({
    atMin,
    atMax,
    decrement,
    increment,
    displayValue: disabled ? 0 : value
  })


}
