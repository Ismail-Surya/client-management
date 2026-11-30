package in.raptor;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;
import org.springframework.web.bind.annotation.CrossOrigin;

@SpringBootApplication
@ConfigurationPropertiesScan
@CrossOrigin
public class CmBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(CmBackendApplication.class, args);
	}

}
