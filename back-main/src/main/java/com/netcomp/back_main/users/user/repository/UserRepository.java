package com.netcomp.back_main.users.user.repository;

import com.netcomp.back_main.users.user.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.UUID;

public interface UserRepository extends JpaRepository<User, UUID> {
    @org.springframework.data.jpa.repository.EntityGraph(attributePaths = "role")
    List<User> findAllByOrderByNameAsc();
    @org.springframework.data.jpa.repository.EntityGraph(attributePaths = "role")
    java.util.Optional<User> findById(UUID id);
    java.util.Optional<User> findByEmailIgnoreCase(String email);
    boolean existsByEmailIgnoreCase(String email);
    boolean existsByEmailIgnoreCaseAndIdNot(String email, UUID id);
}
