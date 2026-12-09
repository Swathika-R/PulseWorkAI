let Students=[{"id":1,"name":"Swathi"},{"id":2,"name":"Sowbakya"}]

export const getStudents=(req,res)=>{
    res.send(Students)
}
export const patchwork=("/students/:id",(req,res)=>{
    let student=Students.find(u=>u.id==req.params.id)
    student.name=req.body.name
    let S=Students.mao(s=>s.id==req.params.id?student:s)
    Students=s 
    res.send(Students)
})
export const UpdateStudents=(req,res)=>{
    let id=req.params.id
    let student = Students.map(s => s.id ==id?req.body:s);
    students=student
    res.send(Students)
}