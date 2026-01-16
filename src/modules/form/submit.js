import dayjs from "dayjs"
import {scheduleNew} from "../../services/schedule-new"
import {scheduleDays} from "../schedules/load.js"

const form = document.querySelector("form")
const selectedDate = document.getElementById("date")
const clientName = document.getElementById("client")

const inputDate = dayjs(new Date).format("YYYY-MM-DD")

// Carrega a data atual e a minima
selectedDate.value = inputDate
selectedDate.min = inputDate

form.onsubmit = async (event) => {
    // Previne o comportamento padrão de carregar a página
    event.preventDefault()

    try {
        // Recuoerando o nome do cliente
        const name = clientName.value.trim()
        
        if(!name)
            return alert("Informe o nome do cliente")

        // Recupera o horário selecionado
        const hourSelected = document.querySelector(".hour-selected")

        // Recuperando o horário selecionado
        if(!hourSelected)
            return alert("Selecione o horário de atendimento")

        // Recupera somente a hora fazendo a desestruturação
        const [hour] = hourSelected.innerText.split(":")
        
        // Insere a hora na data
        const when = dayjs(selectedDate.value).add(hour, "hour")

        // Gera um ID de horario de agendamento
        const id = new Date().getTime()

        // Realiza o agendamento
        await scheduleNew({
            id, 
            name, 
            when
        })

        // Recarrega os agendamentos
        await scheduleDays()

        // Limpa o input de nome do cliente
        clientName.value = ""

    } catch (error) {
        alert("Não foi possível realizar o agendamento")
        console.log(error)
    }
}