export default async function UserProfile({params}: any){
    const {id} = await params
    return(
        <div className="flex h-lvh justify-center items-center tracking-wider text-2xl">Hi {id} !</div>
    )
}