
export default function Greeting(props) {
  return (
    <div>
        <h1>Hello From Greeting..</h1>
        <h3>My name is : {props.fname} </h3>
        <h4>My age is : {props.age} </h4>
    </div>
  )
}
