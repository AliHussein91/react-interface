import {useState, useEffect, useCallback} from 'react';
import {BiCalendar} from 'react-icons/bi';
import Search from './components/Search';
import AddAppointment from './components/AddAppointment';
import type {Appointment} from './types/appointment';

import AppointmentInfo from './components/AppointmentInfo';

function App() {
	const [appointmentList, setAppointmentList] = useState<Appointment[]>([]);
	const [query, setQuery] = useState<string>('');
	const [sortBy, setSortBy] = useState<keyof Appointment>('petName');
	const [orderBy, setOrderBy] = useState('asc');

	const filteredAppointments: Appointment[] = appointmentList
		.filter((appointment: Appointment) => {
			return (
				appointment.petName.toLowerCase().includes(query.toLocaleLowerCase()) ||
				appointment.aptNotes
					.toLowerCase()
					.includes(query.toLocaleLowerCase()) ||
				appointment.ownerName
					.toLowerCase()
					.includes(query.toLocaleLowerCase()) ||
				appointment.aptDate.toLowerCase().includes(query.toLocaleLowerCase())
			);
		})
		.sort((a, b) => {
			const order = orderBy === 'asc' ? 1 : -1;
			return (
				a[sortBy].toLowerCase() <
				b[sortBy].toLowerCase() ? -1 * order : 1 * order
			)
		});

	const fetchData = useCallback(() => {
		fetch('./data.json')
			.then((res) => res.json())
			.then((data) => {
				setAppointmentList(data);
			});
	}, []);

	useEffect(() => {
		fetchData();
	}, [fetchData]);

	return (
		<div className="App container mx-auto mt-3 font-thin">
			<h1 className="text-5xl mb-3">
				<BiCalendar className="inline-block text-red-400 align-top" />
				Your Appointments
			</h1>
			<AddAppointment 
				onSendAppointment={(myAppointment: Appointment ) => setAppointmentList([...appointmentList, myAppointment])}
				lastId={appointmentList.reduce((max: number, appointment: Appointment)=> (Number(appointment.id)> max)? Number(appointment.id) : max, 0)}
			/>
			<Search
				query={query}
				onQueryChange={(myQuery) => setQuery(myQuery)}
				orderBy={orderBy}
				onOrderByChange={(mySort: string) => setOrderBy(mySort)}
				sortBy={sortBy}
				onSortByChange={(mySort: keyof Appointment) => setSortBy(mySort)}
			/>

			<ul className="divide-y divide-gray-200">
				{filteredAppointments.map((appointment: Appointment) => {
					return (
						<AppointmentInfo
							appointment={appointment}
							key={appointment.id}
							onDeleteAppointment={(appointmentId) =>
								setAppointmentList(
									appointmentList.filter(
										(appointment: Appointment) =>
											appointment.id !== appointmentId
									)
								)
							}
						/>
					);
				})}
			</ul>
		</div>
	);
}

export default App;
