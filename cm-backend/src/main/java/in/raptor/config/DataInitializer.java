package in.raptor.config;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Map.Entry;
import java.util.Set;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import in.raptor.entity.Authority;
import in.raptor.entity.Role;
import in.raptor.repository.AuthorityRepository;
import in.raptor.repository.RoleRepository;

@Component

public class DataInitializer implements CommandLineRunner {

	private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);
	
	private final AuthorityRepository authorityRepository;
	private final RoleRepository roleRepository;
	
	private static final List <String> DEFAULT_AUTHORITIES =
			List.of("read", "create", "update", "delete");
	
	private static final Map <String, List <String>> DEFAULT_ROLES = buildDefaultRoles();
	
	public DataInitializer(AuthorityRepository authorityRepository, RoleRepository roleRepository) {
		this.authorityRepository = authorityRepository;
		this.roleRepository = roleRepository;
	}

	private static final Map <String, List <String>> buildDefaultRoles() {
		Map <String, List <String>> roles = new LinkedHashMap <>();
		
		roles.put("VIEWER", List.of("read"));
		roles.put("EDITOR", List.of("read", "create", "update"));
		roles.put("ADMIN", List.of("read", "create", "update", "delete"));
		
		return roles;
	}

	@Override
	public void run(String... args) throws Exception {
		seedAuthorities ();
		seedRoles ();
	}

	private void seedAuthorities () {
		for (String name: DEFAULT_AUTHORITIES) {
			authorityRepository.findByName(name).orElseGet(() -> {
				log.info("Seeding authority: {}", name);
				return authorityRepository.save(
							Authority.of(name)
						);
			});
		}
	}
	
	private void seedRoles () {
		for (Entry<String, List <String>> entry : DEFAULT_ROLES.entrySet()) {
			String roleName = entry.getKey();
			List <String> authorityNames = entry.getValue();
			
			Role role = roleRepository.findByName(roleName).orElseGet(() -> {
				log.info("Seeding role: {}", roleName);
				return roleRepository.save(Role.of(roleName));
			});
			
			boolean changed = false;
			
			Set <Authority> current = role.getAuthorities();
			
			for (String authorityName: authorityNames) {
				Authority authority = authorityRepository.findByName(authorityName)
										.orElseThrow(() -> new IllegalStateException(
													"Authority missing while seeding role " + roleName + ": " + authorityName
												));
				
				if (current.stream().noneMatch(a -> a.getName().equals(authority.getName()))) {
					current.add(authority);
					changed = true;
				}
			}
			
			if (changed) {
				roleRepository.save(role);
				log.info("Role {} authorities updated -> {}", roleName, authorityNames);
			}
		}
	}
	
}
