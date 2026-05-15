const Course = ({ course }) => {
  return (
    <div>
      <Header header={course.name} />

      <Content parts={course.parts} />

      <Total parts={course.parts} />
    </div>
  )
}

const Header = ({ header }) => {
  return (
    <h1>{header}</h1>
  )
}

const Content = ({ parts }) => {
  const ready = parts.map(part => <p key={part.id}>{part.name} {part.exercises}</p>)

  return (
    <div>
      {ready}
    </div>
  )
}

const Part = ({ name, exercises }) => {
  return (
    <p>{name} {exercises}</p>
  )
}

const Total = ({ parts }) => {
  const total = parts.reduce((total, part) => {
    return total + part.exercises
  }, 0)
  return (
    <p>total of {total} exercises</p>
  )
}

const App = () => {
   const courses = [
    {
      name: 'Half Stack application development',
      id: 1,
      parts: [
        {
          name: 'Fundamentals of React',
          exercises: 10,
          id: 1
        },
        {
          name: 'Using props to pass data',
          exercises: 7,
          id: 2
        },
        {
          name: 'State of a component',
          exercises: 14,
          id: 3
        },
        {
          name: 'Redux',
          exercises: 11,
          id: 4
        }
      ]
    }, 
    {
      name: 'Node.js',
      id: 2,
      parts: [
        {
          name: 'Routing',
          exercises: 3,
          id: 1
        },
        {
          name: 'Middlewares',
          exercises: 7,
          id: 2
        }
      ]
    }
  ]

  const mappedCourses = courses.map(course => {
    return <Course key={course.id} course={course} />
  })

  console.log(mappedCourses)

  return (
    <div>
      {mappedCourses}
    </div>
  )
}

export default App