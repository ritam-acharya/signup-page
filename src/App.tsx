
export default function App() {
  return <div className="w-[100vw] h-[100vh] flex flex-col items-center justify-between px-4  ">
    <div className="w-full h-auto py-4 flex items-center justify-center text-lg md:text-xl lg:text-2xl font-semibold">llElevenLabs</div>
    <div className="h-auto w-[300px] flex flex-col items-center justify-between gap-1">
      <h2 className="w-full h-auto py-4 px-4 text-lg md:text-xl lg:text-2xl font-bold flex items-center justify-center  ">Create an account</h2>
      <div className="h-auto inline-block px-4 py-4 rounded-lg border border-gray-400 w-full flex items-center justify-center gap-4  font-semibold cursor-pointer  ">
        <div className="h-5 w-5 flex items-center justify-center overflow-hidden">
          <img src="./google.png" alt="" className="h-full w-full object-contain" />
        </div>
        Sign up with google
      </div>
      <div className="h-[2px] w-full bg-gray-300 mb-4 mt-8 "></div>
      <div className="w-full h-auto flex flex-col items-start justify-between gap-3 font-semibold ">
        <p>Email</p>
        <input type="text" className="w-full h-auto px-4 py-2 rounded-md border border-gray-400 outline-none" />
        <p>Password</p>
        <input type="password" className="w-full h-auto px-4 py-2 rounded-md border border-gray-400 outline-none" />
      </div>
      <div className="w-full h-auto px-4 py-3 bg-[#A6A7B0] text-white flex items-center justify-center rounded-lg my-4 ">
        Sign up
      </div>
      <div>
        Already registered? <span className="font-semibold cursor-pointer"><u>sign in</u></span>
      </div>
    </div>
    <div className="w-full h-auto text-gray-500 text-center flex items-center justify-center py-4  px-4 ">
      By contuning, you agree to our Terms of Service and Privacy Policy.
    </div>
  </div>
}