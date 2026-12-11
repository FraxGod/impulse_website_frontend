// import React, { useEffect, useState } from "react"
// import Chart from "react-apexcharts"
// import { getMethod } from "../../core/service/common.api"
// import apiService from "../../core/service/detail"

// const NavChart = ({date}) => {

// const [series,setSeries] = useState([])
// const [categories,setCategories] = useState([])

// useEffect(()=>{

// loadChart()

// },[date])


// const loadChart = async()=>{

// try{

// const response = await getMethod({
// apiUrl: apiService.navHistory
// })

// if(response){

// const navData = response.map(item=>item.nav)

// const dates = response.map(item=>item.date)

// setSeries([
// {
// name:"NAV",
// data:navData
// }
// ])

// setCategories(dates)

// }

// }catch(err){

// console.log(err)

// }

// }


// const options = {

// chart:{
// type:"line",
// toolbar:{show:false},
// zoom:{enabled:false},
// background:"transparent"
// },

// stroke:{
// curve:"smooth",
// width:3
// },

// colors:["#00D4FF"],

// grid:{
// borderColor:"#2a2a2a"
// },

// xaxis:{
// categories:categories,
// labels:{
// style:{
// colors:"#aaa"
// }
// }
// },

// yaxis:{
// labels:{
// style:{
// colors:"#aaa"
// }
// }
// },

// tooltip:{
// theme:"dark"
// }

// }


// return (
// <Chart options={options} series={series} type="line" height={320}/>
// )

// }

// export default NavChart

import React, { useEffect, useState } from "react"
import Chart from "react-apexcharts"
import { getMethod } from "../../core/service/common.api"
import apiService from "../../core/service/detail"

const NavChart = ({date}) => {

  const [series,setSeries] = useState([])
  const [categories,setCategories] = useState([])

  useEffect(()=>{
    loadChart()
  },[date])


  const loadChart = async()=>{

    try{

      const response = await getMethod({
        apiUrl: apiService.navHistory
      })

      if(response){

        const navValues = response.map(item=>item.nav)

        const days = response.map((item,index)=> index + 1)

        setSeries([
          {
            name:"NAV",
            data: navValues
          }
        ])

        setCategories(days)

      }

    }catch(err){

      console.log(err)

    }

  }


  const options = {

    chart:{
      type:"area",
      height:1000,
      background:"transparent",
      toolbar:{show:false},
      zoom:{enabled:false}
    },

    stroke:{
      curve:"smooth",
      width:3
    },

    colors:["#00D4FF"],

    markers:{
      size:0,
      hover:{
        size:8
      }
    },

    fill:{
      type:"gradient",
      gradient:{
        shade:"dark",
        type:"vertical",
        shadeIntensity:0.5,
        gradientToColors:["#00D4FF"],
        opacityFrom:0.45,
        opacityTo:0.05,
        stops:[0,100]
      }
    },

    grid:{
      borderColor:"#2b2b2b",
      strokeDashArray:4
    },

    xaxis:{
      categories:categories,
      axisBorder:{show:false},
      axisTicks:{show:false},
      labels:{
        style:{
          colors:"#9ca3af",
          fontSize:"12px"
        }
      }
    },

    yaxis:{
      labels:{
        formatter:(val)=>{
          return (val/1000000).toFixed(0)+"M"
        },
        style:{
          colors:"#9ca3af"
        }
      }
    },

    tooltip:{
      theme:"dark",
      marker:{show:true},
      y:{
        formatter:(val)=>{
          return "$"+val.toLocaleString()
        }
      }
    },

    dataLabels:{
      enabled:false
    }

  }

  return(

  <Chart
  options={options}
  series={series}
  type="area"
  height="100%"
  width="100%"
/>

  )

}

export default NavChart