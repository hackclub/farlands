require "test_helper"

class HomeControllerTest < ActionDispatch::IntegrationTest
  test "root renders the home page" do
    get root_url

    assert_response :success
    assert_includes response.body, "Home/Index"
  end
end
