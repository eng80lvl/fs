const Notification = ({ message, error }) => {
  const successStyle = {
    color: "green",
    border: "1px solid green",
    backgroundColor: "grey"
  }

  const errorStyle = {
    color: "red",
    border: "1px solid red",
    // backgroundColor: "red"
  }
  
  if (message === null) {
    return null
  }

  return (
    <div style={error ? errorStyle : successStyle}>
      {message}
    </div>
  )
}

export default Notification