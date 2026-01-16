import { scheduleDays } from "../schedules/load"

// Selecionar o input de data
const selectedDate = document.getElementById("date")

// Recarrega a lista de horarios quanto o input de data mudar
selectedDate.onchange = () => scheduleDays()