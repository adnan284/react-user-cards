import Card from "./components/Card"
import CEO from "./components/CEO"
import Users from "./components/Users.json"



function App() {
  return (
    <>
      <CEO />

      <h1 className="text-white text-center text-3xl font-medium my-4 underline decoration-wavy decoration-2 decoration-gray-600">Our Team</h1>

      <div className="grid grid-cols-1 min-[800px]:grid-cols-3 min-[1050px]:grid-cols-4 min-[1450px]:grid-cols-5 gap-4">

        {
          Users.map((object, index) => {
            return (
              <Card key={index} title={object.title} role={object.role} imgUrl={object.imgUrl} likeCount={object.likeCount} />
            )
          })
        }
      </div>


    </>
  )
}

export default App