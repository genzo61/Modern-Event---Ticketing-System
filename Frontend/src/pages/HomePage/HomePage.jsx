import React, { useEffect, useState } from 'react';
import { eventService, categoryService } from '../../services/eventService';
import EventCard from '../../components/EventCard/EventCard';
import { ProgressSpinner } from 'primereact/progressspinner';
import './HomePage.css';

const HomePage = () => {
    const [events, setEvents] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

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
                console.error("Error fetching homepage data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="homepage-container">
            {/* Hero Section */}
            <section className="hero-section glass-card">
                <div className="hero-content">
                    <h1 className="hero-title">Experience <span className="gradient-text">Unforgettable</span> Events</h1>
                    <p className="hero-subtitle">Discover the most trending events in your city and book your tickets in seconds with modern security.</p>
                    <div className="hero-buttons">
                        <button className="cta-button primary">Explore Events</button>
                        <button className="cta-button secondary">Learn More</button>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="categories-section">
                <h2 className="section-title">Browse by Category</h2>
                <div className="categories-grid">
                    {categories.map(cat => (
                        <div key={cat.id} className="category-pill glass-card">
                            {cat.name}
                        </div>
                    ))}
                    {categories.length === 0 && !loading && <span className="empty-msg">No categories found.</span>}
                </div>
            </section>

            {/* Featured Events */}
            <section className="events-grid-section">
                <h2 className="section-title">Upcoming Events</h2>
                {loading ? (
                    <div className="loading-wrapper">
                        <ProgressSpinner style={{width: '50px', height: '50px'}} strokeWidth="8" fill="var(--surface-ground)" animationDuration=".5s" />
                    </div>
                ) : (
                    <div className="events-grid">
                        {events.map(event => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>
                )}
                {!loading && events.length === 0 && (
                    <div className="empty-state glass-card">
                        <i className="pi pi-calendar-times"></i>
                        <p>No upcoming events found. Check back later!</p>
                    </div>
                )}
            </section>
        </div>
    );
};

export default HomePage;
