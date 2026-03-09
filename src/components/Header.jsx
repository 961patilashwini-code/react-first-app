function Header(props){
  return (
    <div>
      <h1>Welcome My Website</h1>
      <h2>{props.name}</h2>
    </div>
  )
}

export default Header