export const isAdmin = (req, res , next)=>{
    const admin =true

    if(!admin){
      return  res.status(404).json({msg:"acces non autorisé"})
    }
    next()
}