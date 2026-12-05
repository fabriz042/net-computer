package com.netcomp.back_main.users.user.repository;

import com.netcomp.back_main.users.user.domain.Role;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RoleRepository extends JpaRepository<Role, String> {}
