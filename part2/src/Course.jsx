const Header = ({name}) => <h1>{name}</h1>

const Content = ({parts}) => (
  <>
    {parts.map((part)=><Part name={part.name} exercises={part.exercises} key={part.id} />)}
  </>
)

const Part = ({name, exercises}) => (
  <p>
    {name} {exercises}
  </p>
)

const Total = ({total}) => <p>Number of exercises {total}</p>

export const Course = ({course}) => {
  return (
    <>
      <Header name={course.name}/>
      <Content parts={course.parts} />
      <Total total={course.parts.reduce((acc, curr)=> acc + curr.exercises, 0)} />
    </>
  )
}