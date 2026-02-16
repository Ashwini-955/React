import "./CoreConcept.css";
export default function CoreConcept(props){
  return(
    <li>
      <h2>{props.title}</h2>
      <p>{props.description}</p>
    </li>
  )
}