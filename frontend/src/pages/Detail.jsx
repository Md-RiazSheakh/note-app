import React from 'react'

const Detail = ({isDark}) => {
  return (
    <div className={isDark? 'bg-gray-900 h-[100vh] flex':'bg-gray-100 h-[100vh] flex'}>
    <div className={isDark? 'flex bg-blue-50 my-16 flex-col p-8 w-[70%] mx-auto h-[80vh] rounded-lg shadow-lg shadow-blue-50 border':'flex bg-gray-900 my-16 flex-col text-white p-8 w-[70%] mx-auto h-[80vh] rounded-lg shadow-xl shadow-blue-100 border'}>
      <div className='flex justify-between mb-2'>
      <h2 className='font-bold text-2xl'>Title</h2>
      <p className='font-semibold'>date</p>
      </div>
      <div className='overflow-y-scroll [&::-webkit-scrollbar]:hidden'>
      <p className='my-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit quidem odit eos doloribus alias accusantium incidunt, est itaque sapiente pariatur iusto vitae ipsum non! Dolorem est deleniti voluptatum dolor ipsa magnam adipisci, maxime dolore, hic labore eligendi voluptas rem repellat veniam necessitatibus quibusdam officia sed nihil quo suscipit facere harum? Dolore similique ducimus aut ea repudiandae. Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus, assumenda a. Minima nesciunt quo eaque in, dolorum iste quisquam incidunt veniam minus vitae dolor, quibusdam perspiciatis neque eius expedita tenetur culpa eum provident, similique vero? Ad consequatur officiis ullam asperiores quidem? Sapiente ex quos aut reiciendis nam. Possimus libero id alias odit doloribus consequuntur temporibus consequatur! Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur ea autem cum magnam quae impedit. Eveniet provident veniam incidunt explicabo itaque soluta sit error perferendis laudantium consequatur facere corporis sunt a, illum recusandae! Eaque esse ab ea cum aspernatur molestias odit obcaecati, assumenda itaque harum eligendi veritatis incidunt, amet blanditiis numquam modi aperiam minus molestiae quia sint? Vitae quae ducimus sint officia assumenda. Molestias omnis minus aliquam earum illo suscipit nihil a natus accusamus voluptates. Praesentium quis ipsam quia quaerat nisi! Mollitia reprehenderit recusandae accusantium repudiandae perferendis hic, ex culpa cupiditate obcaecati doloribus rem! Neque, molestiae voluptas. Ad nam ipsam at autem et, dolore iure delectus dignissimos laboriosam rerum, natus excepturi corporis, ducimus ab ullam veniam voluptas in sequi nulla sed unde officia neque illum quasi. A, repellat optio! Nemo illo doloribus voluptate. A hic illum, cupiditate voluptate molestias voluptas asperiores quas numquam natus laboriosam ab soluta suscipit minus sapiente similique ex deserunt architecto voluptatibus magnam, vel nam tempore. Optio vero voluptas atque voluptatum hic commodi. Quia suscipit facere quidem voluptates tempora ea quaerat, exercitationem vel vero atque aut eligendi rem nostrum soluta aspernatur labore illo animi nisi odio cum sed consequuntur magni, quas fuga! Nemo cum dolorum vel tempore! </p>
      </div>
    </div>
    </div>
  )
}

export default Detail
