const getDesc =["fundamentals","core","Important"];
function getRandom(max){
  return (Math.floor(Math.random()*max));
}
export default function Header(){
  const description=getDesc[getRandom(getDesc.length)];
  return(
    <header>
        <h1>React Essential</h1>
      <p className="read-the-docs">
        we will learn {description} React step by step!
      </p>
      </header>
  )
}