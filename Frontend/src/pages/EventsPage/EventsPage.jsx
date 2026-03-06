import React, { useState, useEffect } from 'react';
import { eventService, categoryService } from '../../services/eventService';
import EventCard from '../../components/EventCard/EventCard';
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';
import { ProgressSpinner } from 'primereact/progressspinner';
import './EventsPage.css';

const EventsPage = () => {
    const [events, setEvents] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [eventsData, categoriesData] = await Promise.all([
                    eventService.getAllEvents(),
                    categoryService.getAllCategories()
                ]);
                setEvents(eventsData);
                setCategories(categoriesData);
            } catch (error) {
                console.error("Error fetching events:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const filteredEvents = events.filter(event => {
        const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             event.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = !selectedCategory || event.categoryId === selectedCategory.id;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="events-page-container">
            <header className="page-header">
                <h1 className="page-title">Explore <span className="gradient-text">All Events</span></h1>
                <p className="page-subtitle">Filter by category or search for keywords to find your next experience.</p>
            </header>

            <div className="filter-bar glass-card">
                <div className="filter-item search-box">
                    <i className="pi pi-search"></i>
                    <InputText 
                        placeholder="Search events..." 
                        value={searchTerm} 
                        onChange={(e) => setSearchTerm(e.target.value)} 
                        className="w-full"
                    />
                </div>
                
                <div className="filter-item category-select">
                    <Dropdown 
                        value={selectedCategory} 
                        options={categories} 
                        onChange={(e) => setSelectedCategory(e.value)} 
                        optionLabel="name" 
                        placeholder="All Categories" 
                        showClear
                        className="w-full"
                    />
                </div>
            </div>

            <div className="results-container">
                {loading ? (
                    <div className="loading-wrapper">
                        <ProgressSpinner />
                    </div>
                ) : (
                    <>
                        <div className="results-info">
                            Showing {filteredEvents.length} events
                        </div>
                        <div className="events-grid">
                            {filteredEvents.map(event => (
                                <EventCard key={event.id} event={event} />
                            ))}
                        </div>
                        {filteredEvents.length === 0 && (
                            <div className="no-results glass-card">
                                <i className="pi pi-search-minus"></i>
                                <p>No events found matching your criteria.</p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default EventsPage;
