// kullanıcı taplosu
package com.event.ticketing.model;

import com.event.ticketing.model.base.BaseEntity;
import com.event.ticketing.model.base.enums.Role;
import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "users") // tablo ismi users veritabanındaki

@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor

public class User extends BaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID) // güvenlik için karışık id kullanıyoruz
    private UUID id;

    @Column(nullable = false)
    private String firstName;
    @Column(nullable = false)
    private String lastName;
    @Column(nullable = false, unique = true)
    private String email;
    @Column(nullable = false)
    private String password;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role;

    // Bir kullanıcının organize ettiği etkinlikler Listesi (One To Many ilişkisi)
    @Builder.Default
    @OneToMany(mappedBy = "organizer", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Event> organizedEvents = new ArrayList<>();

    // Bir kullanıcının sahip olduğu biletler listesi
    @Builder.Default
    @OneToMany(mappedBy = "attendee", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Ticket> tickets = new ArrayList<>();
}
