package com.cognizant.mockito;

public class MyService {
    private final ExternalApi externalApi;

    public MyService(ExternalApi externalApi) {
        this.externalApi = externalApi;
    }

    public String fetchData() {
        return externalApi.getData();
    }

    public void saveData(String key, String value) {
        externalApi.postData(key, value);
    }
}
