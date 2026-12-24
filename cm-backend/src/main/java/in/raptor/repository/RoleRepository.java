package in.raptor.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import in.raptor.entity.Role;

public interface RoleRepository extends JpaRepository<Role, Long> {

	Optional <Role> findByName (String name);
	
}
