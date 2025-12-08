import { useState } from "react"
import axios from "axios"
import { LoaderCircle } from 'lucide-react'

function App(){
  const[ textInput, setTextInput ] = useState("")
  const[ selectValue, setSelectValue ] = useState("")
  const[ result, setResult ] = useState("")
  const[ loading, setLoading ] = useState(false)

  const handleTextTranslation = async () => {
    setLoading(true)
    try{
      const options = {
        method: 'POST',
        url: 'https://google-translator9.p.rapidapi.com/v2',
        headers: {
          'x-rapidapi-key': '5883dd2f95msh059d00338d33271p1a8074jsn34f5b84ee53c',
          'x-rapidapi-host': 'google-translator9.p.rapidapi.com',
          'Content-Type': 'application/json'
        },
        data: {
          q: `${textInput}`,
          source: 'en',
          target: `${selectValue}`,
          format: 'text'
        }
      };

      const response = await axios.request(options)
      setResult(response.data.data.translations[Number(0)].translatedText);
    }
    catch(error){
      console.log(error.data)
    }
    finally{
      setLoading(false)
    }
  }

  console.log(textInput)
  console.log(selectValue)

  return(
    <div className="h-screen w-screen bg-slate-200 flex items-center justify-center">
      
      <div className="flex items-center justify-center flex-col gap-y-16"> 
        <h1 className="text-4xl font-bold"> 
          Text Translator 
        </h1>
        
        <div className="flex items-center justify-center flex-col gap-y-5">
          <textarea name="input-text" className="bg-white h-50 w-[700px] border border-slate-700 outline-none rounded-xl text-lg px-5 py-2"
          onChange={(e) => setTextInput(e.target.value)}/>
          <textarea name="input-text" className="bg-white h-50 w-[700px] border border-slate-700 outline-none rounded-xl text-lg px-5 py-2"
          value={result} readOnly/>
        </div>

        <div>
          <label htmlFor="options"> Converted Into : </label>
          <select name="value" className="bg-white px-5 py-2 rounded-lg border border-zinc-700 outline-none cursor-pointer"
          onChange={(e) => setSelectValue(e.target.value)}> 
            <option value=""> Select </option>
            <option value="hi"> Hindi </option>
            <option value="te"> Telugu </option>
            <option value="bn"> Bengali </option>
            <option value="sa"> Sanskrit </option>
          </select>
        </div>

        <button className="bg-slate-700 text-slate-100 mx-auto w-[700px] py-2 text-2xl rounded-xl cursor-pointer flex items-center justify-center" 
        onClick={handleTextTranslation}> 
          {
            loading ? <LoaderCircle className="animate-spin"/> : "Translate"
          }
        </button>
      </div>

    </div>
  )
}

export default App