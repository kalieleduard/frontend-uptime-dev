const firstWeekDay = new Date(2024, 11, 9);
const lastWeekDay = new Date(2024, 11, 15);

export const scheduleMock = {
	"firstWeekDay": firstWeekDay,
	"lastWeekDay": lastWeekDay,
	"days": [
		{
			"date": firstWeekDay,
			"schedulings": [
				{
					"type": "preventiva",
					"asset": {
						"id": 1,
						"name": "Asset 1",
						"group": "available",
						"licensePlate": "ABC1234",
						"chassis": "CHASSIS1234",
						"imageUrl": "https://via.placeholder.com/150",
						"odometer": 10000,
						"hourmeter": 500,
						"tags": ["tag1", "tag2"]
					},
					"driver": {
						"id": "1",
						"name": "Driver 1",
						"license": "123456789",
						"email": "driver1@example.com",
						"phone": "123-456-7890"
					},
					"itens": [
						"Inspeção visual do veículo", 
						"Ajustes básicos (ex: regulagem de luzes e espelhos)",
						"Verificação de torque de porcas de roda",
						"Checagem de níveis de fluidos",
					],
					"observation": "Nenhuma observação",
					"consultant": "Consultor 1",
					"dealership": {
						"id": "1",
						"name": "Concessionária 1",
						"address": "Endereço 1"
					},
					"scheduleTime": "2024-12-09T09:00:00Z",
					"description": "Routine maintenance",

				},
				{
					"type": "preventiva",
					"asset": {
						"id": 2,
						"name": "Asset 2",
						"group": "unavailable",
						"licensePlate": "DEF5678",
						"chassis": "CHASSIS5678",
						"imageUrl": "https://via.placeholder.com/150",
						"odometer": 20000,
						"hourmeter": 1000,
						"tags": ["tag3", "tag4"]
					},
					"driver": {
						"id": "1",
						"name": "Driver 1",
						"license": "123456789",
						"email": "driver1@example.com",
						"phone": "123-456-7890"
					},
					"itens": [
						"Inspeção visual do veículo", 
						"Ajustes básicos (ex: regulagem de luzes e espelhos)",
						"Verificação de torque de porcas de roda",
						"Checagem de níveis de fluidos",
					],
					"observation": "Nenhuma observação",
					"consultant": "Consultor 1",
					"dealership": {
						"id": "1",
						"name": "Concessionária 1",
						"address": "Endereço 1"
					},
					"scheduleTime": "2024-12-09T11:00:00Z",
					"description": "Safety inspection"
				}
			]
		},
		{
			"date": new Date(firstWeekDay.getTime() + 1 * 24 * 60 * 60 * 1000),
			"schedulings": [
				{
					"type": "corretiva",
					"asset": {
						"id": 3,
						"name": "Asset 3",
						"group": "available",
						"licensePlate": "GHI9012",
						"chassis": "CHASSIS9012",
						"imageUrl": "https://via.placeholder.com/150",
						"odometer": 15000,
						"hourmeter": 750,
						"tags": ["tag5", "tag6"]
					},
					"driver": {
						"id": "1",
						"name": "Driver 1",
						"license": "123456789",
						"email": "driver1@example.com",
						"phone": "123-456-7890"
					},
					"itens": [
						"Inspeção visual do veículo", 
						"Ajustes básicos (ex: regulagem de luzes e espelhos)",
						"Verificação de torque de porcas de roda",
						"Checagem de níveis de fluidos",
					],
					"observation": "Nenhuma observação",
					"consultant": "Consultor 1",
					"dealership": {
						"id": "1",
						"name": "Concessionária 1",
						"address": "Endereço 1"
					},
					"scheduleTime": "2024-12-10T10:00:00Z",
					"description": "Minor repair"
				},
				{
					"type": "preventiva",
					"asset": {
						"id": 4,
						"name": "Asset 4",
						"group": "maintenance",
						"licensePlate": "JKL3456",
						"chassis": "CHASSIS3456",
						"imageUrl": "https://via.placeholder.com/150",
						"odometer": 25000,
						"hourmeter": 1250,
						"tags": ["tag7", "tag8"]
					},
					"driver": {
						"id": "1",
						"name": "Driver 1",
						"license": "123456789",
						"email": "driver1@example.com",
						"phone": "123-456-7890"
					},
					"itens": [
						"Inspeção visual do veículo", 
						"Ajustes básicos (ex: regulagem de luzes e espelhos)",
						"Verificação de torque de porcas de roda",
						"Checagem de níveis de fluidos",
					],
					"observation": "Nenhuma observação",
					"consultant": "Consultor 1",
					"dealership": {
						"id": "1",
						"name": "Concessionária 1",
						"address": "Endereço 1"
					},
					"scheduleTime": "2024-12-10T14:00:00Z",
					"description": "Routine maintenance"
				}
			]
		},
		{
			"date": new Date(firstWeekDay.getTime() + 2 * 24 * 60 * 60 * 1000),
			"schedulings": [
				{
					"type": "preventiva",
					"asset": {
						"id": 5,
						"name": "Asset 5",
						"group": "available",
						"licensePlate": "MNO7890",
						"chassis": "CHASSIS7890",
						"imageUrl": "https://via.placeholder.com/150",
						"odometer": 30000,
						"hourmeter": 1500,
						"tags": ["tag9", "tag10"]
					},
					"driver": {
						"id": "1",
						"name": "Driver 1",
						"license": "123456789",
						"email": "driver1@example.com",
						"phone": "123-456-7890"
					},
					"itens": [
						"Inspeção visual do veículo", 
						"Ajustes básicos (ex: regulagem de luzes e espelhos)",
						"Verificação de torque de porcas de roda",
						"Checagem de níveis de fluidos",
					],
					"observation": "Nenhuma observação",
					"consultant": "Consultor 1",
					"dealership": {
						"id": "1",
						"name": "Concessionária 1",
						"address": "Endereço 1"
					},
					"scheduleTime": "2024-12-11T09:00:00Z",
					"description": "Safety inspection"
				},
				{
					"type": "corretiva",
					"asset": {
						"id": 6,
						"name": "Asset 6",
						"group": "unavailable",
						"licensePlate": "PQR1234",
						"chassis": "CHASSIS1234",
						"imageUrl": "https://via.placeholder.com/150",
						"odometer": 35000,
						"hourmeter": 1750,
						"tags": ["tag11", "tag12"]
					},
					"driver": {
						"id": "1",
						"name": "Driver 1",
						"license": "123456789",
						"email": "driver1@example.com",
						"phone": "123-456-7890"
					},
					"itens": [
						"Inspeção visual do veículo", 
						"Ajustes básicos (ex: regulagem de luzes e espelhos)",
						"Verificação de torque de porcas de roda",
						"Checagem de níveis de fluidos",
					],
					"observation": "Nenhuma observação",
					"consultant": "Consultor 1",
					"dealership": {
						"id": "1",
						"name": "Concessionária 1",
						"address": "Endereço 1"
					},
					"scheduleTime": "2024-12-11T13:00:00Z",
					"description": "Major repair"
				}
			]
		},
		{
			"date": new Date(firstWeekDay.getTime() + 3 * 24 * 60 * 60 * 1000),
			"schedulings": [
				{
					"type": "preventiva",
					"asset": {
						"id": 7,
						"name": "Asset 7",
						"group": "available",
						"licensePlate": "STU5678",
						"chassis": "CHASSIS5678",
						"imageUrl": "https://via.placeholder.com/150",
						"odometer": 40000,
						"hourmeter": 2000,
						"tags": ["tag13", "tag14"]
					},
					"driver": {
						"id": "1",
						"name": "Driver 1",
						"license": "123456789",
						"email": "driver1@example.com",
						"phone": "123-456-7890"
					},
					"itens": [
						"Inspeção visual do veículo", 
						"Ajustes básicos (ex: regulagem de luzes e espelhos)",
						"Verificação de torque de porcas de roda",
						"Checagem de níveis de fluidos",
					],
					"observation": "Nenhuma observação",
					"consultant": "Consultor 1",
					"dealership": {
						"id": "1",
						"name": "Concessionária 1",
						"address": "Endereço 1"
					},
					"scheduleTime": "2024-12-12T08:00:00Z",
					"description": "Routine maintenance"
				},
				{
					"type": "preventiva",
					"asset": {
						"id": 8,
						"name": "Asset 8",
						"group": "maintenance",
						"licensePlate": "VWX9012",
						"chassis": "CHASSIS9012",
						"imageUrl": "https://via.placeholder.com/150",
						"odometer": 45000,
						"hourmeter": 2250,
						"tags": ["tag15", "tag16"]
					},
					"driver": {
						"id": "1",
						"name": "Driver 1",
						"license": "123456789",
						"email": "driver1@example.com",
						"phone": "123-456-7890"
					},
					"itens": [
						"Inspeção visual do veículo", 
						"Ajustes básicos (ex: regulagem de luzes e espelhos)",
						"Verificação de torque de porcas de roda",
						"Checagem de níveis de fluidos",
					],
					"observation": "Nenhuma observação",
					"consultant": "Consultor 1",
					"dealership": {
						"id": "1",
						"name": "Concessionária 1",
						"address": "Endereço 1"
					},
					"scheduleTime": "2024-12-12T15:00:00Z",
					"description": "Safety inspection"
				}
			]
		},
		{
			"date": new Date(firstWeekDay.getTime() + 4 * 24 * 60 * 60 * 1000),
			"schedulings": [
				{
					"type": "corretiva",
					"asset": {
						"id": 9,
						"name": "Asset 9",
						"group": "available",
						"licensePlate": "YZA3456",
						"chassis": "CHASSIS3456",
						"imageUrl": "https://via.placeholder.com/150",
						"odometer": 50000,
						"hourmeter": 2500,
						"tags": ["tag17", "tag18"]
					},
					"driver": {
						"id": "1",
						"name": "Driver 1",
						"license": "123456789",
						"email": "driver1@example.com",
						"phone": "123-456-7890"
					},
					"itens": [
						"Inspeção visual do veículo", 
						"Ajustes básicos (ex: regulagem de luzes e espelhos)",
						"Verificação de torque de porcas de roda",
						"Checagem de níveis de fluidos",
					],
					"observation": "Nenhuma observação",
					"consultant": "Consultor 1",
					"dealership": {
						"id": "1",
						"name": "Concessionária 1",
						"address": "Endereço 1"
					},
					"scheduleTime": "2024-12-13T10:00:00Z",
					"description": "Minor repair"
				},
				{
					"type": "preventiva",
					"asset": {
						"id": 10,
						"name": "Asset 10",
						"group": "unavailable",
						"licensePlate": "BCD7890",
						"chassis": "CHASSIS7890",
						"imageUrl": "https://via.placeholder.com/150",
						"odometer": 55000,
						"hourmeter": 2750,
						"tags": ["tag19", "tag20"]
					},
					"driver": {
						"id": "1",
						"name": "Driver 1",
						"license": "123456789",
						"email": "driver1@example.com",
						"phone": "123-456-7890"
					},
					"itens": [
						"Inspeção visual do veículo", 
						"Ajustes básicos (ex: regulagem de luzes e espelhos)",
						"Verificação de torque de porcas de roda",
						"Checagem de níveis de fluidos",
					],
					"observation": "Nenhuma observação",
					"consultant": "Consultor 1",
					"dealership": {
						"id": "1",
						"name": "Concessionária 1",
						"address": "Endereço 1"
					},
					"scheduleTime": "2024-12-13T16:00:00Z",
					"description": "Routine maintenance"
				}
			]
		},
		{
			"date": new Date(firstWeekDay.getTime() + 5 * 24 * 60 * 60 * 1000),
			"schedulings": [
				{
					"type": "preventiva",
					"asset": {
						"id": 11,
						"name": "Asset 11",
						"group": "available",
						"licensePlate": "EFG1234",
						"chassis": "CHASSIS1234",
						"imageUrl": "https://via.placeholder.com/150",
						"odometer": 60000,
						"hourmeter": 3000,
						"tags": ["tag21", "tag22"]
					},
					"driver": {
						"id": "1",
						"name": "Driver 1",
						"license": "123456789",
						"email": "driver1@example.com",
						"phone": "123-456-7890"
					},
					"itens": [
						"Inspeção visual do veículo", 
						"Ajustes básicos (ex: regulagem de luzes e espelhos)",
						"Verificação de torque de porcas de roda",
						"Checagem de níveis de fluidos",
					],
					"observation": "Nenhuma observação",
					"consultant": "Consultor 1",
					"dealership": {
						"id": "1",
						"name": "Concessionária 1",
						"address": "Endereço 1"
					},
					"scheduleTime": "2024-12-14T09:00:00Z",
					"description": "Safety inspection"
				},
				{
					"type": "corretiva",
					"asset": {
						"id": 12,
						"name": "Asset 12",
						"group": "maintenance",
						"licensePlate": "HIJ5678",
						"chassis": "CHASSIS5678",
						"imageUrl": "https://via.placeholder.com/150",
						"odometer": 65000,
						"hourmeter": 3250,
						"tags": ["tag23", "tag24"]
					},
					"driver": {
						"id": "1",
						"name": "Driver 1",
						"license": "123456789",
						"email": "driver1@example.com",
						"phone": "123-456-7890"
					},
					"itens": [
						"Inspeção visual do veículo", 
						"Ajustes básicos (ex: regulagem de luzes e espelhos)",
						"Verificação de torque de porcas de roda",
						"Checagem de níveis de fluidos",
					],
					"observation": "Nenhuma observação",
					"consultant": "Consultor 1",
					"dealership": {
						"id": "1",
						"name": "Concessionária 1",
						"address": "Endereço 1"
					},
					"scheduleTime": "2024-12-14T14:00:00Z",
					"description": "Major repair"
				}
			]
		},
		{
			"date": new Date(firstWeekDay.getTime() + 6 * 24 * 60 * 60 * 1000),
			"schedulings": [
				{
					"type": "preventiva",
					"asset": {
						"id": 13,
						"name": "Asset 13",
						"group": "available",
						"licensePlate": "KLM9012",
						"chassis": "CHASSIS9012",
						"imageUrl": "https://via.placeholder.com/150",
						"odometer": 70000,
						"hourmeter": 3500,
						"tags": ["tag25", "tag26"]
					},
					"driver": {
						"id": "1",
						"name": "Driver 1",
						"license": "123456789",
						"email": "driver1@example.com",
						"phone": "123-456-7890"
					},
					"itens": [
						"Inspeção visual do veículo", 
						"Ajustes básicos (ex: regulagem de luzes e espelhos)",
						"Verificação de torque de porcas de roda",
						"Checagem de níveis de fluidos",
					],
					"observation": "Nenhuma observação",
					"consultant": "Consultor 1",
					"dealership": {
						"id": "1",
						"name": "Concessionária 1",
						"address": "Endereço 1"
					},
					"scheduleTime": "2024-12-15T08:00:00Z",
					"description": "Routine maintenance"
				},
				{
					"type": "preventiva",
					"asset": {
						"id": 14,
						"name": "Asset 14",
						"group": "unavailable",
						"licensePlate": "NOP3456",
						"chassis": "CHASSIS3456",
						"imageUrl": "https://via.placeholder.com/150",
						"odometer": 75000,
						"hourmeter": 3750,
						"tags": ["tag27", "tag28"]
					},
					"driver": {
						"id": "1",
						"name": "Driver 1",
						"license": "123456789",
						"email": "driver1@example.com",
						"phone": "123-456-7890"
					},
					"itens": [
						"Inspeção visual do veículo", 
						"Ajustes básicos (ex: regulagem de luzes e espelhos)",
						"Verificação de torque de porcas de roda",
						"Checagem de níveis de fluidos",
					],
					"observation": "Nenhuma observação",
					"consultant": "Consultor 1",
					"dealership": {
						"id": "1",
						"name": "Concessionária 1",
						"address": "Endereço 1"
					},
					"scheduleTime": "2024-12-15T12:00:00Z",
					"description": "Safety inspection"
				}
			]
		}
	]
}