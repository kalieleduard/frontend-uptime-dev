const firstWeekDay = new Date(2024, 11, 9);
const lastWeekDay = new Date(2024, 11, 15);

export const scheduleMock = {
	"firstWeekDay": firstWeekDay,
	"lastWeekDay": lastWeekDay,
	"days": [
		{
			"date": firstWeekDay,
			"tasks": [
				{
					"type": "preventiva",
					"asset": {
						"id": 1,
						"name": "Asset 1",
						"group": "available"
					},
					"scheduleTime": "2024-12-09T09:00:00Z",
					"description": "Routine maintenance"
				},
				{
					"type": "preventiva",
					"asset": {
						"id": 2,
						"name": "Asset 2",
						"group": "unavailable"
					},
					"scheduleTime": "2024-12-09T11:00:00Z",
					"description": "Safety inspection"
				}
			]
		},
		{
			"date": new Date(firstWeekDay.getTime() + 1 * 24 * 60 * 60 * 1000),
			"tasks": [
				{
					"type": "corretiva",
					"asset": {
						"id": 3,
						"name": "Asset 3",
						"group": "available"
					},
					"scheduleTime": "2024-12-10T10:00:00Z",
					"description": "Minor repair"
				},
				{
					"type": "preventiva",
					"asset": {
						"id": 4,
						"name": "Asset 4",
						"group": "maintenance"
					},
					"scheduleTime": "2024-12-10T14:00:00Z",
					"description": "Routine maintenance"
				}
			]
		},
		{
			"date": new Date(firstWeekDay.getTime() + 2 * 24 * 60 * 60 * 1000),
			"tasks": [
				{
					"type": "preventiva",
					"asset": {
						"id": 5,
						"name": "Asset 5",
						"group": "available"
					},
					"scheduleTime": "2024-12-11T09:00:00Z",
					"description": "Safety inspection"
				},
				{
					"type": "corretiva",
					"asset": {
						"id": 6,
						"name": "Asset 6",
						"group": "unavailable"
					},
					"scheduleTime": "2024-12-11T13:00:00Z",
					"description": "Major repair"
				}
			]
		},
		{
			"date": new Date(firstWeekDay.getTime() + 3 * 24 * 60 * 60 * 1000),
			"tasks": [
				{
					"type": "preventiva",
					"asset": {
						"id": 7,
						"name": "Asset 7",
						"group": "available"
					},
					"scheduleTime": "2024-12-12T08:00:00Z",
					"description": "Routine maintenance"
				},
				{
					"type": "preventiva",
					"asset": {
						"id": 8,
						"name": "Asset 8",
						"group": "maintenance"
					},
					"scheduleTime": "2024-12-12T15:00:00Z",
					"description": "Safety inspection"
				}
			]
		},
		{
			"date": new Date(firstWeekDay.getTime() + 4 * 24 * 60 * 60 * 1000),
			"tasks": [
				{
					"type": "corretiva",
					"asset": {
						"id": 9,
						"name": "Asset 9",
						"group": "available"
					},
					"scheduleTime": "2024-12-13T10:00:00Z",
					"description": "Minor repair"
				},
				{
					"type": "preventiva",
					"asset": {
						"id": 10,
						"name": "Asset 10",
						"group": "unavailable"
					},
					"scheduleTime": "2024-12-13T16:00:00Z",
					"description": "Routine maintenance"
				}
			]
		},
		{
			"date": new Date(firstWeekDay.getTime() + 5 * 24 * 60 * 60 * 1000),
			"tasks": [
				{
					"type": "preventiva",
					"asset": {
						"id": 11,
						"name": "Asset 11",
						"group": "available"
					},
					"scheduleTime": "2024-12-14T09:00:00Z",
					"description": "Safety inspection"
				},
				{
					"type": "corretiva",
					"asset": {
						"id": 12,
						"name": "Asset 12",
						"group": "maintenance"
					},
					"scheduleTime": "2024-12-14T14:00:00Z",
					"description": "Major repair"
				}
			]
		},
		{
			"date": new Date(firstWeekDay.getTime() + 6 * 24 * 60 * 60 * 1000),
			"tasks": [
				{
					"type": "preventiva",
					"asset": {
						"id": 13,
						"name": "Asset 13",
						"group": "available"
					},
					"scheduleTime": "2024-12-15T08:00:00Z",
					"description": "Routine maintenance"
				},
				{
					"type": "preventiva",
					"asset": {
						"id": 14,
						"name": "Asset 14",
						"group": "unavailable"
					},
					"scheduleTime": "2024-12-15T12:00:00Z",
					"description": "Safety inspection"
				}
			]
		}
	]
}