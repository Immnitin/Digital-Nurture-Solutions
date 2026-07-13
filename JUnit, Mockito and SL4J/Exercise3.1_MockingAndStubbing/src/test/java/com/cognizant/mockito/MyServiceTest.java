package com.cognizant.mockito;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.*;

import org.junit.jupiter.api.Test;
import org.mockito.Mockito;

public class MyServiceTest {
    @Test
    public void testExternalApi() {
        // Arrange: Create a mock object for the external API and stub it
        ExternalApi mockApi = Mockito.mock(ExternalApi.class);
        when(mockApi.getData()).thenReturn("Mock Data");
        
        MyService service = new MyService(mockApi);

        // Act: Invoke the service method
        String result = service.fetchData();

        // Assert: Verify the result matches the stubbed response
        assertEquals("Mock Data", result);
    }
}
